import { GraphQLBoolean, GraphQLList, GraphQLNonNull } from "graphql";
import { ChangePostInput, CreatePostInput, IPostChange, IPostInput, Post } from "../types/Post.js";
import { UUIDType } from "../types/uuid.js";
import { IContext } from "../types/Context.js";

export const postFields = {
  posts: {
    type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(Post))),
    resolve: async (_, __, context: IContext) => {
      return context.prisma.post.findMany();
    }
  },
  
  post: {
    type: Post,
    args: { id: { type: new GraphQLNonNull(UUIDType) } },
    resolve: async (_, args: { id: string }, context: IContext) => {
      return context.prisma.post.findUnique({
        where: { id: args.id }
      });
    }
  }
};

export const postResolvers = {
  posts: {
    resolve: async (parent: {id: string}, _, context: IContext) => {
      return await context.postLoader.load(parent.id);
    }
  }
};

export const postMutationFields = {
  createPost: {
        type: new GraphQLNonNull(Post),
        args: { dto: { type: new GraphQLNonNull(CreatePostInput) } },
        resolve: async (_, args: IPostInput, context: IContext) => {
          return context.prisma.post.create({ data: args.dto, });
        }
      },
      changePost: {
        type: new GraphQLNonNull(Post),
       args: { 
        id: { type: new GraphQLNonNull(UUIDType) },
        dto: { type: new GraphQLNonNull(ChangePostInput) } 
      },
        resolve: async (_, args: { id: string; dto: IPostChange }, context: IContext) => {
          return context.prisma.post.update({ 
            where: { id: args.id },
            data: args.dto,
          });
        }
      },
      deletePost: {
        type: GraphQLBoolean,
        args: { 
          id: { type: new GraphQLNonNull(UUIDType) },
        },
        resolve: async (_, args: { id: string }, context: IContext) => {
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