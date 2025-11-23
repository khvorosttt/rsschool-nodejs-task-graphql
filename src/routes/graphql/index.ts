import { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { createGqlResponseSchema, gqlResponseSchema } from './schemas.js';
import { graphql, GraphQLObjectType, GraphQLSchema, parse, validate } from 'graphql';
import { memberTypeFields } from './resolvers/memberType.js';
import { postFields, postMutationFields } from './resolvers/post.js';
import { profileFields, profileMutationFields } from './resolvers/profile.js';
import { userFields, userMutationFields } from './resolvers/user.js';
import depthLimit from 'graphql-depth-limit';
import { postLoader } from './loaders/postLoader.js';
import { profileLoader } from './loaders/profileLoader.js';
import { memberTypeLoader } from './loaders/memberTypeLoader.js';
import { subscribedToUserLoader, userLoader, userSubscribedToLoader } from './loaders/userLoader.js';

const MAX_DEPTH_LIMIT = 5;

const plugin: FastifyPluginAsyncTypebox = async (fastify) => {
  const { prisma } = fastify;

  fastify.route({
    url: '/',
    method: 'POST',
    schema: {
      ...createGqlResponseSchema,
      response: {
        200: gqlResponseSchema,
      },
    },
    async handler(req) {
      const depthError = validate(schema, parse(req.body.query), [depthLimit(MAX_DEPTH_LIMIT)]);
      if(depthError.length) {
        return { errors: depthError };
      }
      
      return graphql({
        schema,
        source: req.body.query,
        variableValues: req.body.variables,
        contextValue: {
          prisma,
          postLoader: postLoader(prisma),
          profileLoader: profileLoader(prisma),
          memberTypeLoader: memberTypeLoader(prisma),
          userLoader: userLoader(prisma),
          userSubscribedToLoader: userSubscribedToLoader(prisma),
          subscribedToUserLoader: subscribedToUserLoader(prisma),
        },
      });
    },
  });
};

const schema = new GraphQLSchema({
  query: new GraphQLObjectType({
    name: 'RootQuery',
    fields: {
      ...memberTypeFields,
      ...postFields,
      ...profileFields,
      ...userFields
    }
  }),
  mutation: new GraphQLObjectType({
    name: 'RootMutation',
    fields: {
      ...postMutationFields,
      ...profileMutationFields,
      ...userMutationFields,
    }
  })
});

export default plugin;
