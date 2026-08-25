"use client"

import Link from "next/link"
import { useState, useRef, useEffect } from "react"
import { serviceCategories } from "@/lib/services"

export default function ServicesMegaMenu() {
    const [isOpen, setIsOpen] = useState(false)
    const [hoverTimeout, setHoverTimeout] = useState(null)
    const wrapperRef = useRef(null)

    const categories = serviceCategories

    const openMenu = () => {
        if (hoverTimeout) clearTimeout(hoverTimeout)
        setIsOpen(true)
    }

    const closeMenu = () => {
        const timeout = setTimeout(() => setIsOpen(false), 200)
        setHoverTimeout(timeout)
    }

    const handleKeyDown = (e) => {
        if (e.key === "Escape") {
            setIsOpen(false)
            wrapperRef.current?.querySelector('button')?.focus()
        }
    }

    useEffect(() => {
        const handleGlobalKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsOpen(false)
            }
        }
        document.addEventListener("keydown", handleGlobalKeyDown)
        return () => document.removeEventListener("keydown", handleGlobalKeyDown)
    }, [])

    return (
        <div
            ref={wrapperRef}
            className="mega-menu-wrapper"
            onMouseEnter={openMenu}
            onMouseLeave={closeMenu}
        >
            <button
                type="button"
                className="font-outfit font-18 weight-500 color-1 mega-menu-trigger"
                aria-haspopup="true"
                aria-expanded={isOpen}
                aria-controls="services-mega-menu"
                onClick={(e) => {
                    e.preventDefault()
                    setIsOpen(!isOpen)
                }}
                onKeyDown={handleKeyDown}
            >
                Services <span aria-hidden="true"><i className="fa-solid fa-angle-down" /></span>
            </button>

            <div
                id="services-mega-menu"
                className={`services-mega-menu ${isOpen ? "is-open" : ""}`}
                role="menu"
                aria-label="Services mega menu"
                onMouseEnter={openMenu}
                onMouseLeave={closeMenu}
            >
                <div className="mega-menu-container">
                    {categories.map((category) => (
                        <section key={category.slug} className="mega-menu-column">
                            <h3 className="mega-menu-category-title">
                                <Link href={category.href} className="color-29 text-decoration-none">
                                    {category.category}
                                </Link>
                            </h3>
                            <ul className="mega-menu-services-list" role="list">
                                {category.services.map((service) => (
                                    <li key={service.slug} className="mega-menu-service-item" role="none">
                                        <Link
                                            href={`/services/${category.slug}/${service.slug}`}
                                            className="mega-menu-service-link"
                                            role="menuitem"
                                            onMouseEnter={openMenu}
                                            onMouseLeave={closeMenu}
                                        >
                                            {service.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ))}
                    <div className="mega-menu-all-services-link">
                        <Link href="/services" className="mega-menu-all-services-link-btn" role="menuitem">
                            View All Services <span aria-hidden="true"><i className="fa-solid fa-arrow-right" /></span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}