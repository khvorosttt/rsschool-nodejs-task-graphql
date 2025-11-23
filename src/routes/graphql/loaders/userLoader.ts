import { PrismaClient, User } from "@prisma/client";
import DataLoader from "dataloader";

const userLoader = (prisma: PrismaClient) => {
    return new DataLoader(async(userIds: readonly string[]) => {
        const users = await prisma.user.findMany({
            where: { 
                id: { in: userIds as string[]}
            },
        });
        const usersById = new Map(
            users.map(user => [user.id, user]),
        )
        return userIds.map(userId => usersById.get(userId) || null);
    });
};

const userSubscribedToLoader = (prisma: PrismaClient) => {
    return new DataLoader<string, User[]>(async(userIds: readonly string[]) => {
        const subscriptions = await prisma.subscribersOnAuthors.findMany({
            where: { 
                subscriberId: { in: userIds as string[]}
            },
            include: {
                author: true,
            }
        });
        const subscriptionsByIdMap = new Map<string, User[]>();
        subscriptions.forEach(sub => {
            const existingSub = subscriptionsByIdMap.get(sub.subscriberId) || [];
            subscriptionsByIdMap.set(sub.subscriberId, [...existingSub, sub.author]);
        });
        return userIds.map(userId => subscriptionsByIdMap.get(userId) || []);
    });
}

const subscribedToUserLoader = (prisma: PrismaClient) => {
    return new DataLoader<string, User[]>(async(userIds: readonly string[]) => {
        const subscribers = await prisma.subscribersOnAuthors.findMany({
            where: { 
                authorId: { in: userIds as string[]}
            },
            include: {
                subscriber: true,
            }
        });
        const subscribersByIdMap = new Map<string, User[]>();
        subscribers.forEach(sub => {
            const existingSub = subscribersByIdMap.get(sub.authorId) || [];
            subscribersByIdMap.set(sub.authorId, [...existingSub, sub.subscriber]);
        });
        return userIds.map(userId => subscribersByIdMap.get(userId) || []);
    });
}

export { userLoader, userSubscribedToLoader, subscribedToUserLoader };