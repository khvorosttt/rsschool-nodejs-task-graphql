import { FastifyPluginAsyncTypebox } from '@fastify/type-provider-typebox';
import { createGqlResponseSchema, gqlResponseSchema } from './schemas.js';
import { graphql, GraphQLObjectType, GraphQLSchema, GraphQLString } from 'graphql';
import { memberTypeFields } from './resolvers/memberType.js';
import { postFields } from './resolvers/post.js';
import { profileFields } from './resolvers/profile.js';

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
      testString: {
        type: GraphQLString,
        resolve: async () => {
          return 'Hello!';
        }
      },
      ...memberTypeFields,
      ...postFields,
      ...profileFields
    }
  }),

})

export default plugin;
