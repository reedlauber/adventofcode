package day03

import (
	"fmt"
	// "slices"

	"github.com/spf13/cobra"

	"github.com/reedlauber/adventofcode/pkg/helpers"
)

var Step1Cmd = &cobra.Command{
  Use:   "step1",
  Short: "Runs AoC solutions for 2024, day 1, step 1",
  Run: func(c *cobra.Command, args []string) {
    data := helpers.GetData(c, SampleData, RealData)
    muls := GetMuls(data)
		fmt.Println("2024, Day 3, Step 1")
    fmt.Println(GetMulsSum(muls))
  },
}
