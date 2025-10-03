import express from "express";
import { graphqlHTTP } from "express-graphql";
import dotenv from "dotenv";
import connectDB from "./database/connection.js";
import schema from "./schema/schema.js";

dotenv.config();
connectDB();

const app = express();

app.use("/graphql", graphqlHTTP({
  schema,
  graphiql: true,
}));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}/graphql`));
