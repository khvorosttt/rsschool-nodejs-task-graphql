import { FastifyInstance } from "fastify";
import { GraphQLList, GraphQLNonNull, GraphQLString } from "graphql";
import { Profile } from "../types/Profile.js";

export const profileFields = {
  profiles: {
    type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(Profile))),
    resolve: async (_, __, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.profile.findMany();
    }
  },
  
  profile: {
    type: Profile,
    args: { id: { type: new GraphQLNonNull(GraphQLString) } },
    resolve: async (_, args: { id: string }, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.profile.findUnique({
        where: { id: args.id }
      });
    }
  }
};