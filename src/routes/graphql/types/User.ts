import { GraphQLFloat, GraphQLInputObjectType, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";
import { UUIDType } from "./uuid.js";
import { Post } from "./Post.js";
import { postResolvers } from "../resolvers/post.js";
import { userResolvers } from "../resolvers/user.js";
import { profileResolvers } from "../resolvers/profile.js";
import { Profile } from "./Profile.js";

const User = new GraphQLObjectType({
    name: 'User',
    fields: () => ({
        id: { type: new GraphQLNonNull(UUIDType) },
        name: { type: new GraphQLNonNull(GraphQLString) },
        balance: { type: new GraphQLNonNull(GraphQLFloat) },
        posts: { 
            type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(Post))),
            ...postResolvers.posts
        },
        profile: {
            type: Profile,
            ...profileResolvers.profile
        }, 
        userSubscribedTo: { 
            type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(User))),
            ...userResolvers.userSubscribedTo
        },
        subscribedToUser: {
            type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(User))),
            ...userResolvers.subscribedToUser
        },
    })
});

const CreateUserInput = new GraphQLInputObjectType({
    name: 'CreateUserInput',
    fields: {
        name: { type: new GraphQLNonNull(GraphQLString) },
        balance: { type: new GraphQLNonNull(GraphQLFloat) },
    }
});

const ChangeUserInput = new GraphQLInputObjectType({
    name: 'ChangeUserInput',
    fields: {
        name: { type: GraphQLString },
        balance: { type: GraphQLFloat },
    }
});

export interface IUser {
    name: string;
    balance: number;
}

export interface IUserChange {
    name?: string;
    balance?: number;
}

export { User, CreateUserInput, ChangeUserInput };