import { Kumbh_Sans, Nunito, Outfit, Lora } from 'next/font/google'
import Script from 'next/script'
import "/public/assets/css/plugins/bootstrap.min.css"
import "/public/assets/css/plugins/font-awesome-pro.css"
import "/public/assets/css/plugins/nice-select.css"
import "/public/assets/css/plugins/swiper.bundle.css"
import "/public/assets/icon/font-awesome/css/all.css"
// import "/public/assets/css/plugins/owl.carousel.min.css"
import "/public/assets/css/plugins/modal-video.min.css"
import "/public/assets/css/plugins/mobile.css"
import "/public/assets/css/plugins/aos.css"
import "/public/assets/css/typography.css"
import "/public/assets/css/master.css"
import "/public/assets/css/plugins/responsive.css"

const nunito = Nunito({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
    variable: "--nunito-font-family",
    display: 'swap',
})
const outfit = Outfit({
    weight: ['400', '500', '600', '700', '800', '900'],
    subsets: ['latin'],
    variable: "--outfit-font-family",
    display: 'swap',
})
const kumbh = Kumbh_Sans({
    weight: ['400', '500', '600', '700', '800', '900'],
    subsets: ['latin'],
    variable: "--kumbh-font-family",
    display: 'swap',
})
const lora = Lora({
    weight: ['400', '500', '600', '700'],
    subsets: ['latin'],
    variable: "--lora-font-family",
    display: 'swap',
})

const siteUrl = 'https://ssgacas.com'
const siteName = 'SSGA CAs'

const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'AccountingService',
    name: siteName,
    url: siteUrl,
    logo: `${siteUrl}/assets/images/logo/ssgaca-logo.svg`,
    sameAs: [
        'https://www.linkedin.com/company/ssga-cas',
        'https://twitter.com/ssgacas',
        'https://www.facebook.com/ssgacas',
    ],
    telephone: '+91-99538-56288',
    email: 'info@ssgaca.com',
    address: {
        '@type': 'PostalAddress',
        streetAddress: '192, GF, Pocket D-2, Pocket 2, Sector 11, Rohini',
        addressLocality: 'Delhi',
        addressRegion: 'Delhi',
        postalCode: '110085',
        addressCountry: 'IN',
    },
    areaServed: 'IN',
    priceRange: '$$',
    description: 'Leading Chartered Accountants firm providing comprehensive audit, taxation, corporate compliance, international taxation, NRI services, and business advisory.',
    foundingDate: '2010',
    knowsAbout: [
        'Statutory Audit',
        'Internal Audit',
        'Forensic Audit',
        'Due Diligence',
        'Risk Assessment',
        'Income Tax Litigation',
        'Corporate Law Disputes',
        'GST Compliance & Litigation',
        'Transfer Pricing',
        'DTAA Advisory',
        'Cross-Border Taxation',
        'Expat Taxation',
        'Foreign Investment Compliance',
        'NRI Tax Filing',
        'Foreign Remittance Compliance',
        'NRI Property Taxation',
        'Company Formation',
        'LLP Registration',
        'ROC Compliance',
        'Business Restructuring',
        'Corporate Governance',
        'Resident Director Services',
        'Virtual Office Services',
        'Bookkeeping Services',
        'Payroll Processing',
        'Virtual CFO Services',
        'Personal Tax Filing',
        'Corporate Tax Filing',
    ],
}

const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteName,
    url: siteUrl,
    potentialAction: {
        '@type': 'SearchAction',
        target: {
            '@type': 'EntryPoint',
            urlTemplate: `${siteUrl}/search?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
    },
}

export const metadata = {
    metadataBase: new URL(siteUrl),
    title: {
        default: 'SSGA CAs | Chartered Accountants | Audit, Tax & Advisory Services',
        template: '%s | SSGA CAs',
    },
    description: 'SSGA CAs - Leading Chartered Accountants firm providing comprehensive audit, taxation, corporate compliance, international taxation, NRI services, and business advisory. Expert CAs, CS & CPAs delivering tailored solutions for businesses across India.',
    keywords: ['Chartered Accountants', 'Audit Services', 'Tax Advisory', 'Corporate Compliance', 'International Taxation', 'NRI Tax Services', 'GST Compliance', 'Virtual CFO', 'SSGA CAs'],
    authors: [{ name: 'SSGA CAs' }],
    creator: 'SSGA CAs',
    publisher: 'SSGA CAs',
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    openGraph: {
        type: 'website',
        locale: 'en_IN',
        url: siteUrl,
        siteName,
        title: 'SSGA CAs | Chartered Accountants | Audit, Tax & Advisory Services',
        description: 'SSGA CAs - Leading Chartered Accountants firm providing comprehensive audit, taxation, corporate compliance, international taxation, NRI services, and business advisory.',
        images: [
            {
                url: '/assets/images/logo/ssgaca-logo.svg',
                width: 1200,
                height: 630,
                alt: 'SSGA CAs',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'SSGA CAs | Chartered Accountants | Audit, Tax & Advisory Services',
        description: 'SSGA CAs - Leading Chartered Accountants firm providing comprehensive audit, taxation, corporate compliance, international taxation, NRI services, and business advisory.',
        images: ['/assets/images/logo/ssgaca-logo.svg'],
        creator: '@ssgacas',
    },
    verification: {
        google: '[SSGA TO PROVIDE GOOGLE VERIFICATION CODE]',
    },
    icons: {
        icon: '/favicon.ico',
        shortcut: '/favicon.ico',
        apple: '/assets/images/logo/ssgaca-logo.svg',
    },
    manifest: '/manifest.json',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <Script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
                />
                <Script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
                />
            </head>
            <body className={`${nunito.variable} ${outfit.variable} ${kumbh.variable} ${lora.variable}`}>
                {children}
            </body>
        </html>
    )
}
