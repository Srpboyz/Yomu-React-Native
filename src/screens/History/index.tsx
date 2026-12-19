import React, { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { useSelector } from "react-redux";
import { useNavigation } from '@react-navigation/native';
import { Manga, MangaHistory, ReduxState } from "../../types";
import { EventType, sse } from "../../sse";
import HistoryView from "./HistoryView";


const History = () => {
    const [history, setHistory] = useState<MangaHistory[]>([])
    const httpAddress = useSelector((state: ReduxState) => state.httpAddress)
    const navigation = useNavigation()

    useEffect(() => {
        sse.addListener(EventType.MANGA_HISTORY_UPDATED, messageReceived)
    }, [])

    useEffect(() => {
        setHistory([])
        if (httpAddress !== undefined) {
            fetch(`${httpAddress}/history`).then(res => res.json().then(setHistory))
        }
    }, [httpAddress])

    const messageReceived = (manga: Manga) => {
        setHistory(history => [
            { manga: manga, opened: Date.now() / 1000 },
            ...history.filter(h => h.manga.id !== manga.id)
        ].slice(0, 50));
    };

    return (
        <FlatList
            data={history}
            renderItem={({ item, index }) =>
                <HistoryView
                    key={index}
                    history={item}
                    onPress={() => navigation.navigate("MangaCard", { manga: { ...item.manga } })} />
            }
        />
    )
}

export default History