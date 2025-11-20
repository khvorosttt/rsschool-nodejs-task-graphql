import { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { createGqlResponseSchema, gqlResponseSchema } from './schemas.js';
import { graphql, GraphQLObjectType, GraphQLSchema } from 'graphql';
import { memberTypeFields } from './resolvers/memberType.js';
import { postFields, postMutationFields } from './resolvers/post.js';
import { profileFields, profileMutationFields } from './resolvers/profile.js';
import { userFields, userMutationFields } from './resolvers/user.js';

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
      return graphql({
        schema,
        source: req.body.query,
        variableValues: req.body.variables,
        contextValue: {prisma},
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
})

export default plugin;
