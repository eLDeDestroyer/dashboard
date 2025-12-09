import { BarChart2, List, Package, Undo2, User } from 'lucide-react'
import React from 'react'

const Sidebar = () => {
  return (
    <>
              <aside className="w-64 bg-[#162447] shadow-lg p-6 hidden md:block">
                <h1 className="text-2xl font-bold mb-8">Admin Panel</h1>
        
                <nav className="space-y-5 text-lg">
                  <a href='/dashboard' className="flex gap-3 items-center hover:text-blue-300 cursor-pointer">
                    <BarChart2 /> Dashboard
                  </a>
                  <a href='/order' className="flex gap-3 items-center hover:text-blue-300 font-semibold">
                    <List /> Order
                  </a>
                  <a href='/product' className="flex gap-3 items-center hover:text-blue-300 font-semibold">
                    <Package /> Product
                  </a>
                  <a href='/account' className="flex gap-3 items-center hover:text-blue-300 font-semibold">
                    <User /> Account
                  </a>
                  <a className="flex gap-3 items-center hover:text-blue-300 cursor-pointer">
                    <Undo2 /> Return
                  </a>
                </nav>
              </aside>
    </>
  )
}

export default Sidebar