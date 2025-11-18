import { GraphQLFloat, GraphQLList, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";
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

export { User };