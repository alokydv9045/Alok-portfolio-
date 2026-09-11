import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Alok Yadav Portfolio',
    short_name: 'Alok Yadav',
    description: 'Full Stack Developer & Startup Builder Portfolio of Alok Yadav',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A101E',
    theme_color: '#0A101E',
    icons: [
      {
        src: '/favicon.png',
        sizes: 'any',
        type: 'image/png',
      },
    ],
  }
}
