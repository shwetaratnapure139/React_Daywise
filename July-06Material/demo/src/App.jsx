import styled from "styled-components"

const Envision = styled.h1`
font-size: 1.5em;
text-align: center;
color: #BF4F74;
`;
const Pune=styled.button`
color:#BF4F74;
font-size: 1em;
  margin: 1em;
  padding: 0.25em 1em;
  border: 2px solid #BF4F74;
  border-radius: 3px;
`;

const MySection = styled.section`
  padding: 4em;
  background: papayawhip;
`;
function App() {
 

  return (
    <>
     <Shweta>
        Hello World!!
      </Shweta>

      <Pune>
        This is a button
      </Pune>

      <MySection>
        This is a section
      </MySection>
    </>
  )
}

export default App
