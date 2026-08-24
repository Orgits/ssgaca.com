"use client"

import Link from "next/link"
import { useState, useRef, useEffect } from "react"
import { allServices } from "@/lib/services"

export default function ServicesMegaMenu() {
    const [isOpen, setIsOpen] = useState(false)
    const [hoverTimeout, setHoverTimeout] = useState(null)
    const megaMenuRef = useRef(null)
    const triggerRef = useRef(null)

    // Organize services by category for the mega menu
    const megaMenuCategories = [
        {
            title: "Audit & Assurance",
            services: allServices
                .filter(s => ["statutory-audit", "internal-audit", "forensic-audit", "due-diligence", "risk-assessment"].includes(s.slug))
                .map(s => ({ label: s.name, href: `/services/${s.slug}`, image: s.image }))
        },
        {
            title: "Tax & Litigation",
            services: allServices
                .filter(s => ["income-tax-litigation", "corporate-law-disputes", "transfer-pricing", "dtaa", "cross-border-taxation", "expat-taxation"].includes(s.slug))
                .map(s => ({ label: s.name, href: `/services/${s.slug}`, image: s.image }))
        },
        {
            title: "Corporate & Compliance",
            services: allServices
                .filter(s => ["foreign-investment-compliance", "company-formation", "llp-registration", "roc-compliances", "business-restructuring", "corporate-governance"].includes(s.slug))
                .map(s => ({ label: s.name, href: `/services/${s.slug}`, image: s.image }))
        },
        {
            title: "Business Services",
            services: allServices
                .filter(s => ["nri-tax-filing", "foreign-remittance-compliance", "property-taxation-for-nris", "bookkeeping-services", "payroll-processing", "virtual-cfo-services", "personal-tax-filing", "corporate-tax-filing", "gst-compliance", "virtual-office-services", "resident-director-services"].includes(s.slug))
                .map(s => ({ label: s.name, href: `/services/${s.slug}`, image: s.image }))
        },
    ]

    const handleMouseEnter = () => {
        if (hoverTimeout) clearTimeout(hoverTimeout)
        setIsOpen(true)
    }

    const handleMouseLeave = () => {
        const timeout = setTimeout(() => setIsOpen(false), 150)
        setHoverTimeout(timeout)
    }

    const handleKeyDown = (e) => {
        if (e.key === "Escape") {
            setIsOpen(false)
        }
    }

    useEffect(() => {
        const handleKeyDownGlobal = (e) => {
            if (e.key === "Escape") {
                setIsOpen(false)
            }
        }
        document.addEventListener("keydown", handleKeyDownGlobal)
        return () => document.removeEventListener("keydown", handleKeyDownGlobal)
    }, [])

    return (
        <>
            <Link
                ref={triggerRef}
                href="/services"
                className="font-outfit font-18 weight-500 color-1 mega-menu-trigger"
                aria-haspopup="true"
                aria-expanded={isOpen}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onKeyDown={handleKeyDown}
            >
                Services <span><i className="fa-solid fa-angle-down" /></span>
            </Link>
            <div
                ref={megaMenuRef}
                className="services-mega-menu"
                role="menu"
                aria-label="Services mega menu"
                onMouseEnter={() => {
                    if (hoverTimeout) clearTimeout(hoverTimeout)
                    setIsOpen(true)
                }}
                onMouseLeave={handleMouseLeave}
            >
                <div className="mega-menu-container">
                    {megaMenuCategories.map((category, catIndex) => (
                        <div key={category.title} className="mega-menu-column">
                            <div className="mega-menu-category-title">
                                {category.title}
                            </div>
                            <ul className="mega-menu-services-list" role="list">
                                {category.services.map((service) => (
                                    <li key={service.slug} className="mega-menu-service-item">
                                        <Link
                                            href={service.href}
                                            className="mega-menu-service-link"
                                            onMouseEnter={() => setIsOpen(true)}
                                            onMouseLeave={handleMouseLeave}
                                        >
                                            {service.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <div className="mega-menu-all-services-link">
                        <Link href="/services" className="mega-menu-all-services-link-btn">
                            View All Services <span><i className="fa-solid fa-arrow-right" /></span>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}