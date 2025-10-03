import { 
GraphQLSchema, 
GraphQLObjectType, 
GraphQLID, 
GraphQLList, 
GraphQLString, 
GraphQLInt, 
GraphQLError 
} from "graphql";
import { UserType, CompanyType } from "./types.js";
import { User, Company } from "../database/models.js";

const RootQuery = new GraphQLObjectType({
name: "RootQueryType",
fields: {
    users: {
    type: new GraphQLList(UserType),
    async resolve(_parentNode, _args, context) {
        console.log("Context:", context);
        return await User.find();
    },
    },
    user: {
    type: UserType,
    args: { id: { type: GraphQLID } },
    async resolve(_parentValue, args) {
        const user = await User.findById(args.id);
        if (!user) throw new GraphQLError(`Can't find the user with id (${args.id})`);
        return user;
    },
    },
    companies: {
    type: new GraphQLList(CompanyType),
    async resolve() {
        return await Company.find();
    },
    },
    company: {
    type: CompanyType,
    args: { id: { type: GraphQLID } },
    async resolve(_parentValue, args) {
        const company = await Company.findById(args.id);
        if (!company) throw new GraphQLError(`Can't find the company with id (${args.id})`);
        return company;
    },
    },
},
});

const Mutation = new GraphQLObjectType({
name: "Mutation",
fields: {
    //  Add User
    addUser: {
    type: UserType,
    args: {
        firstName: { type: GraphQLString },
        age: { type: GraphQLInt },
        email: { type: GraphQLString },
        companyId: { type: GraphQLID },
    },
    async resolve(_parent, args) {
        const newUser = new User({
        firstName: args.firstName,
        age: args.age,
        email: args.email,
        companyId: args.companyId || null,
        });
        return await newUser.save();
    },
    },

    // Update User
    updateUser: {
    type: UserType,
    args: {
        id: { type: GraphQLID },
        firstName: { type: GraphQLString },
        age: { type: GraphQLInt },
        email: { type: GraphQLString },
        companyId: { type: GraphQLID },
    },
    async resolve(_parent, args) {
        return await User.findByIdAndUpdate(
        args.id,
        {
            $set: {
            firstName: args.firstName,
            age: args.age,
            email: args.email,
            companyId: args.companyId,
            },
        },
        { new: true }
        );
    },
    },

    // Delete User
    deleteUser: {
    type: UserType,
    args: { id: { type: GraphQLID } },
    async resolve(_parent, args) {
        return await User.findByIdAndDelete(args.id);
    },
    },

    // Add Company
    addCompany: {
    type: CompanyType,
    args: {
        name: { type: GraphQLString },
        slogan: { type: GraphQLString },
    },
    async resolve(_parent, args) {
        const company = new Company({
        name: args.name,
        slogan: args.slogan,
        });
        return await company.save();
    },
    },

    // Update Company
    updateCompany: {
    type: CompanyType,
    args: {
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        slogan: { type: GraphQLString },
    },
    async resolve(_parent, args) {
        return await Company.findByIdAndUpdate(
        args.id,
        { $set: { name: args.name, slogan: args.slogan } },
        { new: true }
        );
    },
    },

    // Delete Company
    deleteCompany: {
    type: CompanyType,
    args: { id: { type: GraphQLID } },
    async resolve(_parent, args) {
        return await Company.findByIdAndDelete(args.id);
    },
    },
},
});

export default new GraphQLSchema({ query: RootQuery, mutation: Mutation });
