import { PrismaClient, Profile } from "@prisma/client";
import DataLoader from "dataloader"

const profileLoader = (prisma: PrismaClient) => {
    return new DataLoader<string, Profile | null>(async(userIds: readonly string[]) => {
        const profiles = await prisma.profile.findMany({
            where: { 
                userId: {in: userIds as string[] }
            }
        });
        const profileByUser = new Map(
            profiles.map(profile => [profile.userId, profile])
        );
        return userIds.map((id) => profileByUser.get(id)  || null);
    });
    
};

export { profileLoader };