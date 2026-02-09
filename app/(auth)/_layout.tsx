import { Stack } from 'expo-router'
import React from 'react'

export default function _layout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                animation: 'fade_from_bottom',
            }}
        >
            <Stack.Screen
                name="sign-in"
                options={{
                    title: 'Sign In',
                }}
            />
            <Stack.Screen
                name="sign-up"
                options={{
                    title: 'Sign Up',
                }}
            />
        </Stack>
    )
}
