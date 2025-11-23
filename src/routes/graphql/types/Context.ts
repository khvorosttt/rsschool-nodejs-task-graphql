import { FastifyInstance } from "fastify";
import DataLoader from "dataloader";
import { MemberType, Post, Profile, User } from "@prisma/client";

export interface IContext {
    prisma: FastifyInstance['prisma'];
    postLoader: DataLoader<string, Post[]>;
    profileLoader: DataLoader<string, Profile | null>;
    memberTypeLoader: DataLoader<string, MemberType | null>;
    userLoader: DataLoader<string, User | null>,
    userSubscribedToLoader: DataLoader<string, User[]>,
    subscribedToUserLoader: DataLoader<string, User[]>,
}