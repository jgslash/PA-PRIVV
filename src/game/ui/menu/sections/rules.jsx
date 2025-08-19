const Rules = () => {
  return (
    <>
      <div className="menu-content-body scroll-content">
        <h2>Canvas Rules:</h2>
        <p>The main rules are implied in all the canvases.</p>
        <h3>Nations Canvas:</h3>
        <ol>
          <li>Do not place haphazardly.</li>
          <li>
            Do not attack a nation unless your purpose is establishing your own
            nation.
          </li>
          <li>Follow your leader's orders.</li>
          <li>Only official leaders of the nations can create NAPs.</li>
          <li>Both leaders must consent the NAP.</li>
          <li>Do not break NAPs before their deadline.</li>
          <li>Do not create anything that isn't a nation.</li>
          <li>You must place according to a template.</li>
          <li>Do not automatically place pixels.</li>
        </ol>
        <h3>Chaos Canvas:</h3>
        <ol>
          <li>Do anything you want as long as it respects the main rules.</li>
        </ol>
        <h3>Artistic Canvas</h3>
        <ol>
          <li>Do not place haphazardly.</li>
          <li>
            Do not attack an art unless your purpose is establishing your own
            artwork.
          </li>
          <li>Do not create nations in here.</li>
          <li>You must place according to a template.</li>
          <li>Do not automatically place pixels.</li>
        </ol>
      </div>
    </>
  );
}

export default Rules;