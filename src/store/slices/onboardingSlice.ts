import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface onboardingState {
    onboarding: object
}

const initialState: onboardingState = {
    onboarding: {
        hasVisited: false,
        shopTutorialCompleted: false,
        packsTutorialCompleted: false,
        collectionTutorialCompleted: false
    }
}

const onboardingSlice = createSlice({
    name: "onboarding",
    initialState,
    reducers: {
        setOnboarding: (state, action: PayloadAction<object>) => { state.onboarding = action.payload },
        addOnboarding: (state, action: PayloadAction<object>) => { state.onboarding = action.payload },
        removeOnboarding: (state, action: PayloadAction<object>) => { state.onboarding = action.payload },
    }
})

export const { setOnboarding, addOnboarding, removeOnboarding } = onboardingSlice.actions
export default onboardingSlice.reducer