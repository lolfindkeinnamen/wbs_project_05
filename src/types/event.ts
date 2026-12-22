export type EventT = {
    id: number,
    title: string,
    description: string | null,
    date: string,
    location: string,
    latitude: number | null,
    longitude: number | null,
    organizerId: number,
    createdAt: string,
    updatedAt: string,
};


export type EventsResponseT = {
    totalCount: number,
    totalPages: number,
    currentPage: number,
    hasNextPage: boolean,
    hasPreviousPage: boolean,
    results: EventT[],

};