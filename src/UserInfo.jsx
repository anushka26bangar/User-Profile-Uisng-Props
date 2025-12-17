function UserInfo(props) {
  return (
    <div>
      <h3>User Information</h3>
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
    </div>
  );
}

export default UserInfo;
