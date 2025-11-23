import { Post, PrismaClient } from "@prisma/client";
import DataLoader from "dataloader"

const postLoader = (prisma: PrismaClient) => {
    return new DataLoader<string, Post[]>(async(userIds) => {
        const posts = await prisma.post.findMany(
            {
                where: {
                    authorId: { in: userIds as string[] }
                },
            }
        );
        const postsByAuthorsMap = new Map<string, Post[]>();
        posts.forEach(post => {
            const existingPosts = postsByAuthorsMap.get(post.authorId) || [];
            postsByAuthorsMap.set(post.authorId, [...existingPosts, post]);
        });
        return userIds.map(userId => postsByAuthorsMap.get(userId) || []);
    });
}

export { postLoader };