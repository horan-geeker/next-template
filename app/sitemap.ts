import { MetadataRoute } from 'next'
import { appConfig } from '@/config/app'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = appConfig.webDomain

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 1,
        },
        // Add other static routes here if needed
        // {
        //   url: `${baseUrl}/about`,
        //   lastModified: new Date(),
        //   changeFrequency: 'monthly',
        //   priority: 0.8,
        // },
    ]
}
