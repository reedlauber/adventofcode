package day03

import (
	"fmt"
	// "slices"

	"github.com/spf13/cobra"

	"github.com/reedlauber/adventofcode/pkg/helpers"
)

var Step2Cmd = &cobra.Command{
  Use:   "step2",
  Short: "Runs AoC solutions for 2024, day 3, step 2",
  Run: func(c *cobra.Command, args []string) {
    data := helpers.GetData(c, SampleData2, RealData)
    muls := GetConditionalMuls(data)
		fmt.Println("2024, Day 3, Step 2")
    fmt.Println(GetMulsSum(muls))
  },
}
