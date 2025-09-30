import OnePiece from "./components/OnePiece.tsx";
import styled from "styled-components";
import { useEffect, useState } from "react";
import type { OnePieceCharacter } from "./interfaces/OnePieceCharacters.ts";

const ParentDiv = styled.div`
    width: 80vw;
    margin: auto;
    border: 5px darkgoldenrod solid;
`;

export default function App() {
    const [data, setData] = useState<OnePieceCharacter[]>([]);

    // useEffect will fetch the data that we need from the API
    useEffect(() => {
        async function fetchData(): Promise<void> {
            const rawData = await fetch("https://api.jikan.moe/v4/anime/21/characters");

            //The API response is stored in a variable called characters which is
            // retrieved from the data property in the JSON file
            //The {data : any[]} means that the objects that the API is grabbing from can have any type
            const { data: characters }: { data: any[] } = await rawData.json();

            // In the JSON file fetched above due to the fact that the fields that we need is nested within
            // the JSON file we must remap the file by the characters so that we can get the fields we need
            // from the API
            setData(
                characters
                    // Filter helps me grab the element called "main" which
                    // gives me specifically the main characters of the show which is the Straw hat crew
                    .filter((c) => c.role === "Main")
                    .map((c) => ({
                        mal_id: c.character.mal_id,
                        role: c.role,
                        name: c.character.name,
                        image: c.character.images.jpg.image_url,
                    }))
            );
        }
        fetchData()
            //Checks if API calling succeeded or failed
            .then(() => console.log("Data fetched successfully"))
            .catch((e) => console.log("There was the error: " + e));
    }, [data.length]);

    return (
        <ParentDiv>
            <OnePiece data={data} />
        </ParentDiv>
    );
}