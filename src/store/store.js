import {create} from 'zustand';
import { immer } from 'zustand/middleware/immer';
import {devtools} from 'zustand/middleware';
import { persist } from 'zustand/middleware';

const countStore = create(persist(devtools(immer((set)=>{
    return {
        count: 0,
        incrementCount: () =>{
            set(state =>{
                state.count++
            })
        },
        decrementCount: () =>{
            set(state=>{
               if(state.count > 0) state.count--
            })
        },
        reset: () =>{
             set(state=>{
                state.count = 0
            })
        },       
        beshcrementCount: () => {
            set(state => ({
                count: Math.min(state.count +5, 15)
            }))
        },
        beshmincrementCount: () => {
            set(state => ({
                count: Math.max(state.count - 5, 0)
            }))
        },
    }
}))));

export default countStore;
