'use client'

import Link from "next/link"
import { BreadcrumbSchema } from "@/components/seo/StructuredData"

export default function Breadcrumb({ breadcrumbTitle, breadcrumbs = [], categorySlug = '' }) {
    const defaultBreadcrumbs = [
        { name: 'Home', url: 'https://ssgacas.com' },
        { name: 'Services', url: 'https://ssgacas.com/services' },
    ]

    const allBreadcrumbs = breadcrumbs.length > 0
        ? breadcrumbs
        : breadcrumbTitle
            ? [...defaultBreadcrumbs, { name: breadcrumbTitle, url: `https://ssgacas.com/services/${categorySlug}/${breadcrumbTitle.toLowerCase().replace(/\s+/g, '-')}` }]
            : defaultBreadcrumbs

    return (
        <>
            <BreadcrumbSchema breadcrumbs={allBreadcrumbs} />
            <div className="welcomeabout-area">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="welcomeaboiut2 text-center">
                            <h1 className="font-lora font-60 lineh-64 weight-500 color margin-b24">{breadcrumbTitle}</h1>
                            <p className="font-20 weight-500 font-ks lineh-20 color">
                                <nav aria-label="Breadcrumb">
                                    <ol className="breadcrumb justify-content-center mb-0">
                                        {allBreadcrumbs.map((item, index) => (
                                            <li key={item.url} className="breadcrumb-item d-inline" itemProp="itemListElement" itemscope itemType="https://schema.org/ListItem">
                                                {index < allBreadcrumbs.length - 1 ? (
                                                    <Link href={item.url} itemProp="item" className="color">
                                                        <span itemProp="name">{item.name}</span>
                                                    </Link>
                                                ) : (
                                                    <span itemProp="name" aria-current="page">{item.name}</span>
                                                )}
                                                <meta itemProp="position" content={index + 1} />
                                            </li>
                                        ))}
                                    </ol>
                                </nav>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
