import { cachedQueryResolvers } from './cached-queries'
import { mutationResolvers } from './mutations'

export const resolvers = {
    ...cachedQueryResolvers,
    ...mutationResolvers,
}
