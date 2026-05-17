"use client";

import { useOptimistic, useState, useTransition } from "react";

type Reducer<T> = (items: T[]) => T[];

export function useOptimisticList<T>(initial: T[]) {
    const [settled, setSettled] = useState(initial);
    const [items, dispatch] = useOptimistic(
        settled,
        (state: T[], reducer: Reducer<T>) => reducer(state)
    );
    const [, startTransition] = useTransition();

    const mutate = (reducer: Reducer<T>, action: () => Promise<unknown>) => {
        startTransition(async () => {
            dispatch(reducer);
            await action();
            setSettled(reducer);
        });
    };

    return { items, mutate, setItems: setSettled };
}
