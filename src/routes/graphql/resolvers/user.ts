import { FastifyInstance } from "fastify";
import { GraphQLBoolean, GraphQLList, GraphQLNonNull, GraphQLObjectType } from "graphql";
import { ChangeUserInput, CreateUserInput, IUser, IUserChange, User } from "../types/User.js";
import { UUIDType } from "../types/uuid.js";

export const userFields = {
  users: {
    type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull((User)))),
    resolve: async (_, __, context: { prisma: FastifyInstance['prisma'] }) => {
      const users = await context.prisma.user.findMany();
      return users || [];
    }
  },
  user: {
    type: User as GraphQLObjectType,
    args: { id: { type: new GraphQLNonNull(UUIDType) } },
    resolve: async (_, args: { id: string }, context: { prisma: FastifyInstance['prisma'] }) => {
      const user = await context.prisma.user.findUnique({
        where: { id: args.id }
      });
      return user;
    }
  }
};

export const userResolvers = {
  userSubscribedTo: {
    resolve: async (parent: {id: string}, _, context: { prisma: FastifyInstance['prisma'] }) => {
      const subscriptions = await context.prisma.subscribersOnAuthors.findMany({
        where: { 
          subscriberId: parent.id
        },
        include: { 
          author: true
        }
      });
      return subscriptions.map(sub => sub.author) || [];
    }
  },
  subscribedToUser: {
    resolve: async (parent: {id: string}, _, context: { prisma: FastifyInstance['prisma'] }) => {
      const subscribers =  await context.prisma.subscribersOnAuthors.findMany({
        where: { authorId: parent.id },
        include: {
          subscriber: true
        }
      });
      return subscribers.map(sub => sub.subscriber) || [];
    }
  }
};

export const userMutationFields = {
  createUser: {
    type: new GraphQLNonNull(User),
    args: { dto: { type: CreateUserInput } },
    resolve: async (_, args: {dto: IUser}, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.user.create({ data: args.dto, });
    }
  },
  changeUser: {
    type: new GraphQLNonNull(User),
    args: { 
      id: { type: new GraphQLNonNull(UUIDType) },
      dto: { type: ChangeUserInput } 
    },
    resolve: async (_, args: { id: string; dto: IUserChange }, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.user.update({ 
        where: { id: args.id },
        data: args.dto,
      });
    }
  },
  deleteUser: {
    type: GraphQLBoolean,
    args: { 
      id: { type: new GraphQLNonNull(UUIDType) },
    },
    resolve: async (_, args: { id: string; }, context: { prisma: FastifyInstance['prisma'] }) => {
      try{
        await context.prisma.user.delete({ 
          where: { id: args.id },
        });
        return true;
      } catch(_) {
        return false;
      }
    }
  },
  subscribeTo: {
    type: GraphQLBoolean,
    args: {
      userId: { type: new GraphQLNonNull(UUIDType) },
      authorId: { type: new GraphQLNonNull(UUIDType) },
    },
    resolve: async (_, args: { userId: string; authorId: string }, context: { prisma: FastifyInstance['prisma'] }) => {
      try{
        await context.prisma.subscribersOnAuthors.create({ 
          data: {
            subscriberId: args.userId,
            authorId: args.authorId
          },
        });
        return true;
      } catch(_) {
        return false;
      }
    }
  },
  unsubscribeFrom: {
    type: GraphQLBoolean,
    args: {
      userId: { type: new GraphQLNonNull(UUIDType) },
      authorId: { type: new GraphQLNonNull(UUIDType) },
    },
    resolve: async (_, args: { userId: string; authorId: string }, context: { prisma: FastifyInstance['prisma'] }) => {
      try{
        await context.prisma.subscribersOnAuthors.delete({ 
          where: {
            subscriberId_authorId: {
              subscriberId: args.userId,
              authorId: args.authorId,
            },
          },
        });
        return true;
      } catch(_) {
        return false;
      }
    }
  }
}