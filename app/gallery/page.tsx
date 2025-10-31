'use client';

import React from 'react'
import dynamic from 'next/dynamic'
const PortfolioFilter1 = dynamic(() => import('@/components/elements/PortfolioFilter1'), { ssr: false,})
import Layout from "@/components/layout/Layout";
import Newsletter from "@/components/sections/home1/Newsletter";
export default function Gallery_Page() {
    return (
        <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Gallery">
            <PortfolioFilter1/>
            <Newsletter/>
        </Layout>
    )
}
