/* Mục đích: Component Header dùng chung cho các trang trong app. */
import React from "react";
import { Header as ZMPHeader } from "zmp-ui";

const Header: React.FunctionComponent = () => {
  return (
    <ZMPHeader
      title="Thương Gia Thị Trường"
      showBackIcon={true}
      className="text-white shadow-md border-none pb-2 pt-1"
    />
  );
};

export default Header;
