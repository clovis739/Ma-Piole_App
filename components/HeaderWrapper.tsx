import React from 'react'
import { View } from 'react-native'

export default function HeaderWrapper({ children }: { children: React.ReactNode }) {
    return (
        <View className="flex-row items-center justify-between w-full p-4 bg-white shadow-sm border-b border-b-gray-100">
            {children}
        </View>
    )
}
