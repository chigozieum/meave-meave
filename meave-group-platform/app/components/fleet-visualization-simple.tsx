"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Truck, MapPin, Activity, Zap } from 'lucide-react'

export function FleetVisualizationSimple() {
  const [activeIndex, setActiveIndex] = useState(0)

  const trucks = [
    { id: "MEV-001", driver: "John Martinez", location: "Houston, TX", status: "active", color: "bg-blue-600" },
    { id: "MEV-002", driver: "Sarah Johnson", location: "San Antonio, TX", status: "active", color: "bg-green-600" },
    { id: "MEV-003", driver: "Mike Rodriguez", location: "Edinburg, TX", status: "maintenance", color: "bg-yellow-600" },
    { id: "MEV-004", driver: "Lisa Chen", location: "Dallas, TX", status: "active", color: "bg-purple-600" },
    { id: "MEV-005", driver: "Carlos Mendoza", location: "Austin, TX", status: "idle", color: "bg-gray-600" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % trucks.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [trucks.length])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Activity className="w-4 h-4 text-green-400" />
      case 'maintenance': return <Zap className="w-4 h-4 text-yellow-400" />
      default: return <Activity className="w-4 h-4 text-gray-400" />
    }
  }

  return (
    <div className="w-full h-full rounded-xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 p-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white mb-2">Meave Group Fleet</h3>
        <p className="text-slate-400">Real-time fleet monitoring across Texas</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {trucks.map((truck, index) => (
          <Card 
            key={truck.id} 
            className={`bg-slate-800 border-slate-700 transition-all duration-500 ${
              index === activeIndex ? 'ring-2 ring-blue-500 scale-105' : ''
            }`}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${truck.color}`} />
                  <span className="text-white font-semibold">{truck.id}</span>
                </div>
                {getStatusIcon(truck.status)}
              </div>
              <p className="text-slate-300 text-sm mb-2">{truck.driver}</p>
              <div className="flex items-center space-x-1 text-slate-400 text-xs">
                <MapPin className="w-3 h-3" />
                <span>{truck.location}</span>
              </div>
              <Badge 
                className={`mt-2 ${
                  truck.status === 'active' ? 'bg-green-600' :
                  truck.status === 'maintenance' ? 'bg-yellow-600' : 'bg-gray-600'
                } text-white`}
              >
                {truck.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="bg-slate-800/50 rounded-lg p-4">
          <div className="flex items-center justify-center mb-2">
            <Truck className="w-6 h-6 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-white">487</div>
          <div className="text-slate-400 text-sm">Active Trucks</div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4">
          <div className="flex items-center justify-center mb-2">
            <Activity className="w-6 h-6 text-green-400" />
          </div>
          <div className="text-2xl font-bold text-white">98.7%</div>
          <div className="text-slate-400 text-sm">Uptime</div>
        </div>
        <div className="bg-slate-800/50 rounded-lg p-4">
          <div className="flex items-center justify-center mb-2">
            <MapPin className="w-6 h-6 text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-white">50</div>
          <div className="text-slate-400 text-sm">States</div>
        </div>
      </div>
    </div>
  )
}
