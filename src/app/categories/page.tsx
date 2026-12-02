import React from 'react'
import Section from '../_components/Section/Section'
import { FaLayerGroup } from "react-icons/fa";
import HomeCategories from '../_components/HomeCategories/HomeCategories'

export default function Categories() {
  return (
    <div>
<Section
  title="All Categories"
  description="Browse our wide range of product categories"
  icon={<FaLayerGroup />}
/>
 <div className="container mx-auto px-4 py-4 sm:py-6">
         <HomeCategories detailed={true}/>
        </div>
    </div>
  )
}
