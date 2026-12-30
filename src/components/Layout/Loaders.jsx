import { Grid, Skeleton, Stack } from "@mui/material";
import { BouncingSkeleton } from "../styles/styledComponents";

const LayoutLoader = () => {
  return (
    <Grid container height={"Calc(100vh - 4rem)"} spacing={"1rem"}>
      <Grid
        size={{ sm: 4, md: 3 }}
        sx={{
          display: { xs: "none", sm: "block" },
        }}
        height={"100%"}
      >
        <Skeleton variant="rounded" height={"100vh"} />
      </Grid>
      <Grid size={{ xs: 12, sm: 8, md: 5, lg: 6 }} height={"100%"}>
        <Stack spacing={"1rem"}>
          {Array.from({ length: 10 }).map((_, index) => (
            <Skeleton key={index} variant="rectangular" height={"5rem"} />
          ))}
        </Stack>
      </Grid>
      <Grid
        size={{ md: 4, lg: 3 }}
        sx={{
          display: { xs: "none", md: "block" },
        }}
        height={"100%"}
      >
        <Skeleton variant="rectangular" height={"100vh"} />
      </Grid>
    </Grid>
  );
};

const TypingLoader = () => {
  return (
    <Stack
      spacing={"0.5rem"}
      direction={"row"}
      padding={"0.5rem"}
      justifyContent={"center"}
    >
      {Array.from({ length: 3 }).map((_, index) => (
        <BouncingSkeleton
          key={index}
          variant="circular"
          width={10}
          height={10}
          style={{
            animationDelay: `${(index + 1) * 0.1}s`,
          }}
        />
      ))}
    </Stack>
  );
};
export { LayoutLoader, TypingLoader };
