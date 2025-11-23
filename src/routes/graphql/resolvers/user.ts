import { GraphQLBoolean, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLResolveInfo } from "graphql";
import { ChangeUserInput, CreateUserInput, IUser, IUserChange, User } from "../types/User.js";
import { UUIDType } from "../types/uuid.js";
import { IContext } from "../types/Context.js";
import { parseResolveInfo } from "graphql-parse-resolve-info";
import { User as UserClient } from "@prisma/client";

export const userFields = {
  users: {
    type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull((User)))),
    resolve: async (_, __, context: IContext, info: GraphQLResolveInfo) => {
      const parsed = parseResolveInfo(info);
      const fields = parsed?.fieldsByTypeName.User;
      const include: {
        userSubscribedTo?: boolean;
        subscribedToUser?: boolean;
      } = {};
      if(fields && 'userSubscribedTo' in fields){
        include['userSubscribedTo'] = true;
      }
      if(fields && 'subscribedToUser' in fields){
        include['subscribedToUser'] = true;
      }
      const users = await context.prisma.user.findMany({include});
      if(fields && ('userSubscribedTo' in fields || 'subscribedToUser' in fields)){
        const userByIdMap = new Map<string, UserClient>(
          users.map(user => [user.id, user])
        );
        users.forEach(user =>{
          if (user.subscribedToUser) {
            const subscribedUsers = user.subscribedToUser.map(sub => userByIdMap.get(sub.authorId));          
            context.subscribedToUserLoader.prime(user.id, subscribedUsers as UserClient[]);
          }
          if (user.userSubscribedTo) {
            const subscriberUsers = user.userSubscribedTo?.map(sub => userByIdMap.get(sub.subscriberId));
            context.userSubscribedToLoader.prime(user.id, subscriberUsers as UserClient[]);
          }
        });
      }
      
      users.forEach(user => {
        context.userLoader.prime(user.id, user);
      });
      return users || [];
    }
  },
  user: {
    type: User as GraphQLObjectType,
    args: { id: { type: new GraphQLNonNull(UUIDType) } },
    resolve: async (_, args: { id: string }, context: IContext) => {
      return context.userLoader.load(args.id);
    }
  }
};

export const userResolvers = {
  userSubscribedTo: {
    resolve: async (parent: {id: string}, _, context: IContext) => {
      return context.userSubscribedToLoader.load(parent.id)
    }
  },
  subscribedToUser: {
    resolve: async (parent: {id: string}, _, context: IContext) => {
      return context.subscribedToUserLoader.load(parent.id)
    }
  }
};

export const userMutationFields = {
  createUser: {
    type: new GraphQLNonNull(User),
    args: { dto: { type: CreateUserInput } },
    resolve: async (_, args: {dto: IUser}, context: IContext) => {
      return context.prisma.user.create({ data: args.dto, });
    }
  },
  changeUser: {
    type: new GraphQLNonNull(User),
    args: { 
      id: { type: new GraphQLNonNull(UUIDType) },
      dto: { type: ChangeUserInput } 
    },
    resolve: async (_, args: { id: string; dto: IUserChange }, context: IContext) => {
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
    resolve: async (_, args: { id: string; }, context: IContext) => {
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
    resolve: async (_, args: { userId: string; authorId: string }, context: IContext) => {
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
    resolve: async (_, args: { userId: string; authorId: string }, context: IContext) => {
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