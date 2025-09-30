import styled from "styled-components";
import type { OnePieceCharacter } from "../interfaces/OnePieceCharacters";

const OPcharactergrid = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    padding: 25px;
    background: #faf3e0; 
`;

const Header = styled.div`
    text-align: center;
    font-family: "Georgia", serif;
    font-size: calc(5px + 4vw);
    margin: 20px; 
    color: #4b2e05;
    border-bottom: 3px solid #8b4513;
    padding-bottom: 10px;
    font-weight: bold;
 `

const CharacterCard = styled.div`
    border: 3px solid #8b4513;
    background: #fff8dc; 
    margin: 15px;
    padding: 20px;
    width: 220px;
    text-align: center;
    font-family: 'Georgia', serif;
    
    
    
    h1 {
        font-size: calc(2px + 1vw);
        color: #4b2e05; 
        margin-bottom: 8px;
    }

    p {
        font-size: calc(2px + 1vw);
        color: #5c4033;
        font-weight: bold;
        margin-bottom: 12px;
    }

    img {
        width: 100%;
        border: 2px solid #8b4513;
    }
`;


export default function OnePiece(props: { data: OnePieceCharacter[] }) {
    return (
        <>
            <Header>Straw Hat Crew☠️</Header>
            <OPcharactergrid>
                {props.data.map((char) => (
                    <CharacterCard>
                        <h1>{char.name}</h1>
                        <img src={char.image} alt={`image of ${char.name}`}/>
                        <p>Role: {char.role}</p>
                    </CharacterCard>
                ))}
            </OPcharactergrid>
        </>
    );
}
