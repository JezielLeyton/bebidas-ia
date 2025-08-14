import type{ StateCreator } from 'zustand'
import AiService from '../services/AiService'

export type AISlice = {
    recipe: string
    generateRecipe: (prompt:string)=>Promise<void>
    isGenerating: boolean
}
export const createAISlice : StateCreator<AISlice>= (set) => ({
    recipe: '',
    isGenerating: false,
    generateRecipe: async (prompt) =>{
        set({
            recipe:'',
            isGenerating: true
        })
        const data = await AiService.generateRecipe(prompt)
        for await (const textPart of data ) {
            set((state) => ({
                recipe: state.recipe+textPart
            }))
        }
        set({
            isGenerating: false
        })
    }
})