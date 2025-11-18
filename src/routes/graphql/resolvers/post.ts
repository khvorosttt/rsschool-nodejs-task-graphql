import { FastifyInstance } from "fastify";
import { GraphQLList, GraphQLNonNull } from "graphql";
import { Post } from "../types/Post.js";
import { UUIDType } from "../types/uuid.js";

export const postFields = {
  posts: {
    type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(Post))),
    resolve: async (_, __, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.post.findMany();
    }
  },
  
  post: {
    type: Post,
    args: { id: { type: new GraphQLNonNull(UUIDType) } },
    resolve: async (_, args: { id: string }, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.post.findUnique({
        where: { id: args.id }
      });
    }
  }
};

export const postResolvers = {
  posts: {
    resolve: async (parent: {id: string}, _, context: { prisma: FastifyInstance['prisma'] }) => {
      return await context.prisma.post.findMany({
        where: { authorId: parent.id }
      });
    }
  }
};