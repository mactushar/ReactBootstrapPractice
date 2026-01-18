const Detail = ({ heading, Icon, detail }) => {
  return (
    <>
      <div
        className="p-3 mt-2 rounded-4 d-inline-flex gap-2 justify-content-center align-items-center"
        style={{ backgroundColor: "#1f283d" }}
      >
        <div
          className="p-4  rounded-3"
          style={{
            backgroundColor: "color-mix(in srgb, #22d3ee, transparent 88%)",
            color: "#22d3ee",
          }}
        >
          <Icon size={30} />
        </div>
        <div className="ms-2">
          <h5>{heading}</h5>
          <p>{detail}</p>
        </div>
      </div>
    </>
  );
};
export default Detail;
