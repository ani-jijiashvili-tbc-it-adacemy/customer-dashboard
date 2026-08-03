import { MonoTypeOperatorFunction, retry, timer } from "rxjs";

export function withRetry<T>(count=1, delay=1000):MonoTypeOperatorFunction<T>{
    return retry({
        count, 
        delay:()=>timer(delay)
    })
}