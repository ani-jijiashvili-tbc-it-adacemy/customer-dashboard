import { MonoTypeOperatorFunction, retry, timeout, timer } from "rxjs";

export function withRetry<T>(count=1, delay=1000):MonoTypeOperatorFunction<T>{
return (source)=>
    source.pipe(
        timeout(5000), 
        retry({
            count, 
            delay:()=>timer(delay)
        })
    )
}