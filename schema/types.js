import { GraphQLObjectType, GraphQLString, GraphQLInt, GraphQLList } from "graphql";
import { Company, User } from "../database/models.js";

export const UserType = new GraphQLObjectType({
  name: "User",
  fields: () => ({
    id: { type: GraphQLString },  
    firstName: { type: GraphQLString },
    age: { type: GraphQLInt },
    email: { type: GraphQLString },
    company: {
      type: CompanyType,
      async resolve(parentValue) {
        return await Company.findById(parentValue.companyId);
      },
    },
  }),
});

export const CompanyType = new GraphQLObjectType({
  name: "Company",
  fields: () => ({
    id: { type: GraphQLString },  
    name: { type: GraphQLString },
    slogan: { type: GraphQLString },
    users: {
      type: new GraphQLList(UserType),
      async resolve(parentValue) {
        return await User.find({ companyId: parentValue.id });
      },
    },
  }),
});
