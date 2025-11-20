import { FastifyInstance } from "fastify";
import { GraphQLBoolean, GraphQLList, GraphQLNonNull, GraphQLString } from "graphql";
import { ChangeProfileInput, CreateProfileInput, IProfile, IProfileChange, Profile } from "../types/Profile.js";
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

export const profileMutationFields = {
  createProfile: {
    type: new GraphQLNonNull(Profile),
    args: { input: { type: CreateProfileInput } },
    resolve: async (_, args: {input: IProfile}, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.profile.create({ data: args.input, });
    }
  },
  changeProfile: {
    type: new GraphQLNonNull(Profile),
    args: { 
      id: { type: new GraphQLNonNull(GraphQLString) },
      input: { type: ChangeProfileInput } 
    },
    resolve: async (_, args: { id: string; input: IProfileChange }, context: { prisma: FastifyInstance['prisma'] }) => {
      return context.prisma.profile.update({ 
        where: { id: args.id },
        data: args.input,
      });
    }
  },
  deleteProfile: {
    type: GraphQLBoolean,
    args: { 
      id: { type: new GraphQLNonNull(GraphQLString) },
    },
    resolve: async (_, args: { id: string; }, context: { prisma: FastifyInstance['prisma'] }) => {
      try{
        await context.prisma.profile.delete({ 
          where: { id: args.id },
        });
        return true;
      } catch(_) {
        return false;
      }
    }
  },
}