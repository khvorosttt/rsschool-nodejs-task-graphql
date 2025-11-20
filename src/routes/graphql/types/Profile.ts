import { GraphQLBoolean, GraphQLInputObjectType, GraphQLInt, GraphQLNonNull, GraphQLObjectType } from "graphql";
import { UUIDType } from "./uuid.js";
import { MemberType, MemberTypeID } from "./MemberType.js";
import { memberTypeResolvers } from "../resolvers/memberType.js";
import { MemberTypeId } from "../../member-types/schemas.js";

const Profile = new GraphQLObjectType({
    name: 'Profile',
    fields:  {
        id: { type: new GraphQLNonNull(UUIDType) },
        isMale: { type: new GraphQLNonNull(GraphQLBoolean) },
        yearOfBirth: { type: new GraphQLNonNull(GraphQLInt) },
        memberType: { 
            type: new GraphQLNonNull(MemberType),
            ...memberTypeResolvers.memberType,
        },
    }
});

const CreateProfileInput = new GraphQLInputObjectType({
    name: 'CreateProfileInput',
    fields: {
        isMale: { type: new GraphQLNonNull(GraphQLBoolean) },
        yearOfBirth: { type: new GraphQLNonNull(GraphQLInt) },
        userId: { type: new GraphQLNonNull(UUIDType) },
        memberTypeId: { type: new GraphQLNonNull(MemberTypeID) },
    }
});

const ChangeProfileInput = new GraphQLInputObjectType({
    name: 'ChangeProfileInput',
    fields: {
        isMale: { type: GraphQLBoolean },
        yearOfBirth: { type: GraphQLInt },
        memberTypeId: { type: MemberTypeID },
    }
});

export interface IProfile {
    isMale: boolean;
    yearOfBirth: number;
    userId: string;
    memberTypeId: MemberTypeId,
}

export interface IProfileChange {
    isMale?: boolean;
    yearOfBirth?: number;
    memberTypeId?: MemberTypeId,
}

export { Profile, CreateProfileInput, ChangeProfileInput };