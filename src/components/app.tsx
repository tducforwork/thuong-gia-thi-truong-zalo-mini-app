// Mục đích: Chứa các Provider chung (Recoil, ZMPRouter, v.v...) và định nghĩa các thẻ React-Router cơ bản của app.
import React, { Suspense } from "react";
import { Route } from "react-router-dom";
import {
  App,
  ZMPRouter,
  AnimationRoutes,
  SnackbarProvider,
  Spinner,
} from "zmp-ui";
import { RecoilRoot } from "recoil";
import HomePage from "../pages";
import Header from "./header";
import BottomNavigation from "./bottom-navigation";

const MyApp = () => {
  return (
    <RecoilRoot>
      <App>
        <Suspense
          fallback={
            <div className="w-screen h-screen flex justify-center items-center">
              <Spinner />
            </div>
          }
        >
          <SnackbarProvider>
            <ZMPRouter>
              <Header />
              <AnimationRoutes>
                <Route path="/" element={<HomePage />} />
              </AnimationRoutes>
              <BottomNavigation />
            </ZMPRouter>
          </SnackbarProvider>
        </Suspense>
      </App>
    </RecoilRoot>
  );
};
export default MyApp;
