import { FastifyInstance } from "fastify";
import { GraphQLBoolean, GraphQLList, GraphQLNonNull, GraphQLString } from "graphql";
import { ChangePostInput, CreatePostInput, IPostChange, IPostInput, Post } from "../types/Post.js";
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

export const postMutationFields = {
  createPost: {
        type: new GraphQLNonNull(Post),
        args: { input: { type: CreatePostInput } },
        resolve: async (_, args: IPostInput, context: { prisma: FastifyInstance['prisma'] }) => {
          return context.prisma.post.create({ data: args.input, });
        }
      },
      changePost: {
        type: new GraphQLNonNull(Post),
       args: { 
        id: { type: new GraphQLNonNull(GraphQLString) },
        input: { type: ChangePostInput } 
      },
        resolve: async (_, args: { id: string; input: IPostChange }, context: { prisma: FastifyInstance['prisma'] }) => {
          return context.prisma.post.update({ 
            where: { id: args.id },
            data: args.input,
          });
        }
      },
      deletePost: {
        type: GraphQLBoolean,
        args: { 
          id: { type: new GraphQLNonNull(GraphQLString) },
        },
        resolve: async (_, args: { id: string }, context: { prisma: FastifyInstance['prisma'] }) => {
          try{
            await context.prisma.post.delete({ 
              where: { id: args.id },
            });
            return true;
          } catch(_) {
            return false;
          }
        }
      }
}