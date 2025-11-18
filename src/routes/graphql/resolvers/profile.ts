import { FastifyInstance } from "fastify";
import { GraphQLList, GraphQLNonNull } from "graphql";
import { Profile } from "../types/Profile.js";
import { UUIDType } from "../types/uuid.js";

export const profileFields = {
  profiles: {
    type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(Profile))),
    resolve: async (_, __, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.profile.findMany();
    }
  },
  
  profile: {
    type: Profile,
    args: { id: { type: new GraphQLNonNull(UUIDType) } },
    resolve: async (_, args: { id: string }, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.profile.findUnique({
        where: { id: args.id }
      });
    }
  }
};

export const profileResolvers = {
  profile: {
    resolve: async (parent: {id: string}, _, context: { prisma: FastifyInstance['prisma'] }) => {
      return await context.prisma.profile.findUnique({
        where: { userId: parent.id }
      });
    }
  }
};