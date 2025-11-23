import { MemberType, PrismaClient } from "@prisma/client";
import DataLoader from "dataloader";

const memberTypeLoader = (prisma: PrismaClient) => {
    return new DataLoader<string, MemberType | null>(async(memberTypeIds: readonly string[]) => {
        const memberTypes = await prisma.memberType.findMany({
            where: {
                id: { in: memberTypeIds as string[] }
            },
        });
        const memberTypesMap = new Map(
            memberTypes.map(memberType => [memberType.id, memberType])
        );
        return memberTypeIds.map(memberTypeId => memberTypesMap.get(memberTypeId) || null);
    });
};

export { memberTypeLoader };