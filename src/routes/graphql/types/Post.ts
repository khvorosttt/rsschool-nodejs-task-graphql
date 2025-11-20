import { GraphQLInputObjectType, GraphQLNonNull, GraphQLObjectType, GraphQLString } from "graphql";
import { UUIDType } from "./uuid.js";

const Post = new GraphQLObjectType({
    name: 'Post',
    fields:  {
        id: { type: new GraphQLNonNull(UUIDType) },
        title: { type: new GraphQLNonNull(GraphQLString) },
        content: { type: new GraphQLNonNull(GraphQLString) },
    }
});

const CreatePostInput  = new GraphQLInputObjectType({
    name: 'CreatePostInput',
    fields: {
        title: { type: new GraphQLNonNull(GraphQLString) },
        content: { type: new GraphQLNonNull(GraphQLString) },
        authorId: { type: new GraphQLNonNull(UUIDType) },
    }
});

const ChangePostInput  = new GraphQLInputObjectType({
    name: 'ChangePostInput',
    fields: {
        title: { type: GraphQLString },
        content: { type: GraphQLString },
    }
});

interface IPost {
    title: string;
    content: string;
    authorId: string;
}

export interface IPostChange {
    title?: string;
    content?: string;
}

export interface IPostInput {
    input: IPost
}

export { Post, CreatePostInput, ChangePostInput };