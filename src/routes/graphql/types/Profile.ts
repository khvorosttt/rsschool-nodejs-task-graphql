import { GraphQLBoolean, GraphQLInt, GraphQLNonNull, GraphQLObjectType } from "graphql";
import { UUIDType } from "./uuid.js";
import { MemberType } from "./MemberType.js";
import { memberTypeResolvers } from "../resolvers/memberType.js";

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

export { Profile };