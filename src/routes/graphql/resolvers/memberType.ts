import { GraphQLList, GraphQLNonNull } from "graphql";
import { MemberType, MemberTypeID } from "../types/MemberType.js";
import { IContext } from "../types/Context.js";

export const memberTypeFields = {
  memberTypes: {
    type: new GraphQLNonNull(new GraphQLList(MemberType)),
    resolve: async (_, __, context: IContext) => {
      return context.prisma.memberType.findMany();
    }
  },
  
  memberType: {
    type: MemberType,
    args: { id: { type: new GraphQLNonNull(MemberTypeID) } },
    resolve: async (_, args: { id: string }, context: IContext) => {
      return context.prisma.memberType.findUnique({
        where: { id: args.id }
      });
    }
  }
};

export const memberTypeResolvers = {
  memberType: {
    resolve: async (parent: {memberTypeId: string}, _, context: IContext) => {
      return await context.memberTypeLoader.load(parent.memberTypeId);
    }
  }
};