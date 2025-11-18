import { FastifyInstance } from "fastify";
import { GraphQLList, GraphQLNonNull, GraphQLString } from "graphql";
import { Post } from "../types/Post.js";

export const postFields = {
  posts: {
    type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(Post))),
    resolve: async (_, __, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.post.findMany();
    }
  },
  
  post: {
    type: new GraphQLNonNull(Post),
    args: { id: { type: new GraphQLNonNull(GraphQLString) } },
    resolve: async (_, args: { id: string }, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.post.findUnique({
        where: { id: args.id }
      });
    }
  }
};