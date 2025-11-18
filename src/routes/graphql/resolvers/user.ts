import { FastifyInstance } from "fastify";
import { GraphQLList, GraphQLNonNull, GraphQLObjectType } from "graphql";
import { User } from "../types/User.js";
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