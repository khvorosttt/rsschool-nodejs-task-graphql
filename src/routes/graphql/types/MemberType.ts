import { GraphQLEnumType, GraphQLFloat, GraphQLInt, GraphQLNonNull, GraphQLObjectType } from "graphql";
import { MemberTypeId } from "../../member-types/schemas.js";

const MemberTypeID = new GraphQLEnumType({
    name: 'MemberTypeId',
    values: {
        BASIC: { value : MemberTypeId.BASIC },
        BUSINESS: { value: MemberTypeId.BUSINESS },
    }

});

const MemberType = new GraphQLObjectType({
    name: 'MemberType',
    fields:  {
        id: { type: new GraphQLNonNull(MemberTypeID) },
        discount: { type: new GraphQLNonNull(GraphQLFloat) },
        postsLimitPerMonth: { type: new GraphQLNonNull(GraphQLInt) },
    }
});

export { MemberType, MemberTypeID };