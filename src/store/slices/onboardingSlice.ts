import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface onboardingState {
    hasVisited: boolean,
    shopTutorialCompleted: boolean,
    packsTutorialCompleted: boolean,
    collectionTutorialCompleted: boolean
}

const initialState: onboardingState = {
    hasVisited: false,
    shopTutorialCompleted: false,
    packsTutorialCompleted: false,
    collectionTutorialCompleted: false
}

const onboardingSlice = createSlice({
    name: "onboarding",
    initialState,
    reducers: {
        sethasVisited: (state, action: PayloadAction<boolean>) => { state.hasVisited = action.payload },
        setshopTutorialCompleted: (state, action: PayloadAction<boolean>) => { state.shopTutorialCompleted = action.payload },
        setpacksTutorialCompleted: (state, action: PayloadAction<boolean>) => { state.packsTutorialCompleted = action.payload },
        setcollectionTutorialCompleted: (state, action: PayloadAction<boolean>) => { state.collectionTutorialCompleted = action.payload }
    }
})

export const { sethasVisited, setshopTutorialCompleted, setpacksTutorialCompleted, setcollectionTutorialCompleted } = onboardingSlice.actions
export default onboardingSlice.reducer